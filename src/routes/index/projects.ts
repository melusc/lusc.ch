/*
	This file is part of lusc.ch, the author's personal website.
	Copyright (C) 2026, Luca Schnellmann <oss@lusc.ch>

	This program is free software: you can redistribute it and/or modify
	it under the terms of the GNU General Public License as published by
	the Free Software Foundation, either version 3 of the License, or
	(at your option) any later version.

	This program is distributed in the hope that it will be useful,
	but WITHOUT ANY WARRANTY; without even the implied warranty of
	MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
	GNU General Public License for more details.
*/

export type Project = (
	| {
			type: 'anchor';
			href: string;
			description: string;
	  }
	| {
			type: 'title';
	  }
) & {
	key: string;
	text: string;
};

export default [
	{
		key: 'links',
		text: 'Links',
		type: 'title',
	},
	{
		key: 'eth',
		text: 'eth.lusc.ch',
		description: 'ETH things.',
		href: 'https://eth.lusc.ch',
		type: 'anchor',
	},
	{
		key: 'projects',
		text: 'Projects',
		type: 'title',
	},
	{
		description:
			'A sudoku solver that can solve hard sudokus using multiple strategies such as "Hidden Pairs", "Naked Pairs", and "Pointing Arrows".',
		href: '/sudoku',
		key: 'sudoku-solver',
		text: 'Sudoku Solver',
		type: 'anchor',
	},
	{
		description: 'A 3D version of Tic Tac Toe.',
		href: '/3d-tic-tac-toe',
		key: '3d-tic-tac-toe',
		text: '3D Tic Tac Toe',
		type: 'anchor',
	},
	{
		description:
			'A truth table generator which shows all assignments and the steps required.',
		href: '/truth-table',
		key: 'truth-table',
		text: 'Truth table',
		type: 'anchor',
	},
	{
		description:
			'A tool to generate TypeScript definitions from JSON. Uses @lusc/json-dts.',
		href: '/json-dts',
		key: 'json-dts',
		text: 'JSON Dts',
		type: 'anchor',
	},
	{
		description:
			'A tool to unlock .docx and .xlsx that have been set to read-only.',
		href: '/unlock-office-documents',
		key: 'unlock-office-documents',
		text: 'Unlock Office Documents',
		type: 'anchor',
	},
	{
		description: 'A page which imitates the Samsung Health app.',
		href: '/fake-fitness-app',
		key: 'fake-fitness-app',
		text: 'Fake Fitness App',
		type: 'anchor',
	},
	{
		description: 'A page where you can convert hex from and to RGB.',
		href: '/hex-to-rgb',
		key: 'hex-to-rgb',
		text: 'Hex-RGB Converter',
		type: 'anchor',
	},
	{
		description:
			'Calculate the least common multiple (LCM) and greatest common divisor (GCD).',
		href: '/lcm-gcd',
		key: 'lcm-gcd',
		text: 'LCM & GCD Calculator',
		type: 'anchor',
	},
	{
		description: 'A fancy clock made up of bars moving up and down.',
		href: '/line-clock',
		key: 'line-clock',
		text: 'Line Clock',
		type: 'anchor',
	},
	{
		description: 'A triangle that moves around and flashes.',
		href: '/animated-triangle',
		key: 'animated-triangle',
		text: 'Animated Triangle',
		type: 'anchor',
	},
] as const satisfies readonly Project[];
