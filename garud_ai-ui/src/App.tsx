// =============================================================================
// MIT License
// Copyright (c) 2026 Aparavi Software AG
// =============================================================================

/**
 * Garud AI — single-pass UAV 3D reconstruction concept interface.
 */

import React from 'react';
import type { ShellAppProps } from 'shell';
import { AppLayout } from 'shell';

const solutionStats = [
	{ label: 'Mission Type', value: 'Single-pass video'  },
	{ label: 'Core Output', value: 'Georeferenced 3D mesh' },
	{ label: 'Use Cases', value: 'Disaster, mapping, ISR' },
];

const pipelineStages = [
	'Frame extraction and quality screening',
	'Sensor fusion with GPS, IMU, and camera metadata',
	'Feature tracking and sparse reconstruction',
	'Dense depth estimation and surface completion',
	'Georeferencing, texturing, and semantic cleanup',
	'Validation against mission metrics and quality thresholds',
];

const challengeItems = [
	'Limited viewing angles from a single flight path',
	'Motion blur and compressed video artifacts',
	'Variable illumination and cast shadows',
	'Dynamic objects such as vehicles and people',
	'GPS inaccuracies, rolling shutter effects, and sensor noise',
	'Real-time or near-real-time processing constraints',
	'Occluded and hidden surfaces',
	'Maintaining metric accuracy without heavy GCP setup',
];

const outputRows = [
	['3D terrain and structures', 'Digital elevation surface, rooftops, facades, and built environment reconstructed in metric space'],
	['Roads and infrastructure', 'Road networks, bridges, utility corridors, and site features extracted into a textured 3D scene'],
	['Vegetation and obstacles', 'Dense vegetation, barriers, poles, and occluding objects represented with geometry and confidence bands'],
	['Textured 3D mesh / point cloud', 'High-fidelity visual model suitable for inspection, measurement, analysis, and visualization'],
];

const evaluationRows = [
	['Geometric accuracy', 'Absolute/relative error against surveyed reference points and terrain models'],
	['Surface completeness', 'Coverage of roofs, roads, facades, and critical infrastructure under occlusion constraints'],
	['Visual realism', 'Texture consistency, sharpness, and color fidelity appropriate for situational awareness'],
	['Runtime performance', 'Near-real-time processing latency suitable for field operations and rapid decision support'],
	['Robustness', 'Stability under motion blur, compression artifacts, changing illumination, and dynamic scene elements'],
];

const styles: Record<string, React.CSSProperties> = {
	page: {
		padding: 32,
		fontFamily: 'var(--rr-font-family, system-ui)',
		background: 'linear-gradient(180deg, rgba(12,19,33,0.96), rgba(7,12,19,1))',
		color: 'var(--rr-text-primary, #edf3ff)',
		minHeight: '100vh',
	},
	wrap: {
		maxWidth: 1180,
		margin: '0 auto',
	},
	header: {
		padding: '24px 0 18px',
		borderBottom: '1px solid rgba(148,163,184,0.25)',
		marginBottom: 24,
	},
	title: {
		margin: 0,
		fontSize: 34,
		fontWeight: 700,
		letterSpacing: '-0.04em',
		color: '#f8fbff',
	},
	subtitle: {
		marginTop: 12,
		fontSize: 15,
		lineHeight: 1.7,
		maxWidth: 920,
		color: 'var(--rr-text-secondary, #bfccdf)',
	},
	stats: {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
		gap: 16,
		margin: '24px 0 30px',
	},
	statCard: {
		padding: 20,
		borderRadius: 14,
		background: 'rgba(15, 23, 42, 0.72)',
		border: '1px solid rgba(96, 165, 250, 0.25)',
		boxShadow: '0 12px 22px rgba(15, 23, 42, 0.18)',
	},
	statLabel: {
		fontSize: 12,
		letterSpacing: '0.08em',
		textTransform: 'uppercase',
		color: '#8ba4c9',
		marginBottom: 8,
	},
	statValue: {
		fontSize: 20,
		fontWeight: 600,
		color: '#edf7ff',
	},
	contentGrid: {
		display: 'grid',
		gridTemplateColumns: '1.1fr 0.9fr',
		gap: 24,
	},
	card: {
		background: 'rgba(15, 23, 42, 0.7)',
		border: '1px solid rgba(148,163,184,0.18)',
		borderRadius: 18,
		padding: 22,
		boxShadow: '0 10px 30px rgba(15, 23, 42, 0.18)',
	},
	sectionTitle: {
		margin: '0 0 16px',
		fontSize: 18,
		fontWeight: 700,
		color: '#edf7ff',
	},
	list: {
		margin: 0,
		paddingLeft: 18,
		lineHeight: 1.9,
		color: '#dfeaf9',
	},
	pill: {
		display: 'inline-block',
		padding: '6px 10px',
		borderRadius: 999,
		background: 'rgba(34,197,94,0.12)',
		border: '1px solid rgba(34,197,94,0.35)',
		color: '#b8f3c6',
		fontSize: 12,
		fontWeight: 600,
		marginRight: 8,
		marginBottom: 8,
	},
	table: {
		width: '100%',
		borderCollapse: 'collapse',
		marginTop: 10,
		fontSize: 14,
	},
	th: {
		padding: '12px 10px',
		textAlign: 'left',
		color: '#dfeaf9',
		fontWeight: 700,
		borderBottom: '1px solid rgba(148,163,184,0.25)',
		verticalAlign: 'top',
	},
	td: {
		padding: '12px 10px',
		borderBottom: '1px solid rgba(148,163,184,0.15)',
		color: '#dfeaf9',
		verticalAlign: 'top',
	},
	sectionSpace: {
		marginTop: 30,
	},
	nav: { padding: '12px 10px' },
	navItem: {
		padding: '8px 10px',
		borderRadius: 8,
		fontSize: 13,
		color: 'var(--rr-text-primary, #edf3ff)',
		cursor: 'pointer',
		marginBottom: 6,
		background: 'rgba(148,163,184,0.06)',
		border: '1px solid rgba(148,163,184,0.08)',
	},
};

const SidebarNav: React.FC = () => (
	<div style={styles.nav}>
		<div style={styles.navItem}>Overview</div>
		<div style={styles.navItem}>Architecture</div>
		<div style={styles.navItem}>Inputs</div>
		<div style={styles.navItem}>Outputs</div>
		<div style={styles.navItem}>Evaluation</div>
	</div>
);

const Content: React.FC<ShellAppProps> = ({ isConnected, identity }) => (
	<div style={styles.page}>
		<div style={styles.wrap}>
			<header style={styles.header}>
				<h1 style={styles.title}>Garud AI: Single-Pass UAV 3D Reconstruction</h1>
				<p style={styles.subtitle}>
					AI-enabled geospatial intelligence system that turns a single drone video pass into a metrically accurate, textured 3D scene model for rapid mapping, inspection, and situational awareness.
				</p>
			</header>

			<div style={styles.stats}>
				{solutionStats.map((stat) => (
					<div key={stat.label} style={styles.statCard}>
						<div style={styles.statLabel}>{stat.label}</div>
						<div style={styles.statValue}>{stat.value}</div>
					</div>
				))}
			</div>

			<div style={styles.contentGrid}>
				<div>
					<div style={styles.card}>
						<h2 style={styles.sectionTitle}>System objective</h2>
						<p style={{ ...styles.subtitle, marginTop: 0 }}>
							The system reconstructs terrain, buildings, roads, obstacle geometry, and vegetation from one continuous drone flight while compensating for sparse viewing angles, motion artifacts, lighting variance, and geolocation noise.
						</p>
						<div style={{ marginTop: 14 }}>
							<span style={styles.pill}>3D terrain</span>
							<span style={styles.pill}>Building facades</span>
							<span style={styles.pill}>Roads + infrastructure</span>
							<span style={styles.pill}>Textured mesh</span>
						</div>
					</div>

					<div style={{ ...styles.card, ...styles.sectionSpace }}>
						<h2 style={styles.sectionTitle}>AI pipeline</h2>
						<ol style={styles.list}>
							{pipelineStages.map((step) => (
								<li key={step}>{step}</li>
							))}
						</ol>
					</div>
				</div>

				<div>
					<div style={styles.card}>
						<h2 style={styles.sectionTitle}>Key challenges</h2>
						<ul style={styles.list}>
							{challengeItems.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</div>

					<div style={{ ...styles.card, ...styles.sectionSpace }}>
						<h2 style={styles.sectionTitle}>Input data</h2>
						<ul style={styles.list}>
							<li><strong>Mandatory:</strong> drone video (1080p/4K), GPS coordinates, flight metadata</li>
							<li><strong>Optional:</strong> IMU, barometric altitude, camera intrinsics, RTK/PPK corrections</li>
						</ul>
					</div>
				</div>
			</div>

			<div style={{ ...styles.card, ...styles.sectionSpace }}>
				<h2 style={styles.sectionTitle}>Desired Output</h2>
				<table style={styles.table}>
					<thead>
						<tr>
							<th style={styles.th}>Output component</th>
							<th style={styles.th}>Expected result</th>
						</tr>
					</thead>
					<tbody>
						{outputRows.map(([component, result]) => (
							<tr key={component}>
								<td style={styles.td}><strong>{component}</strong></td>
								<td style={styles.td}>{result}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div style={{ ...styles.card, ...styles.sectionSpace }}>
				<h2 style={styles.sectionTitle}>Evaluation Criteria</h2>
				<table style={styles.table}>
					<thead>
						<tr>
							<th style={styles.th}>Criterion</th>
							<th style={styles.th}>Measurement focus</th>
						</tr>
					</thead>
					<tbody>
						{evaluationRows.map(([criterion, focus]) => (
							<tr key={criterion}>
								<td style={styles.td}><strong>{criterion}</strong></td>
								<td style={styles.td}>{focus}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div style={{ ...styles.card, ...styles.sectionSpace }}>
				<h2 style={styles.sectionTitle}>Potential applications</h2>
				<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
					{[
						'Border and strategic area mapping',
						'Disaster damage assessment',
						'Urban planning and smart cities',
						'Infrastructure inspection',
						'Construction progress monitoring',
						'Archaeological documentation',
						'Digital twin generation',
						'Military reconnaissance and mission planning',
					].map((item) => (
						<span key={item} style={styles.pill}>{item}</span>
					))}
				</div>
			</div>

			<p style={{ ...styles.subtitle, marginTop: 24, marginBottom: 0, color: '#9bb0ca' }}>
				Connected: {isConnected ? 'yes' : 'no'} · User: {identity?.displayName ?? 'not signed in'}
			</p>
		</div>
	</div>
);

const App: React.FC<ShellAppProps> = (props) => (
	<AppLayout sidebar={<SidebarNav />}>
		<Content {...props} />
	</AppLayout>
);

export default App;
