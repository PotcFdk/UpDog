import { $ } from 'jquery';
import 'jqueryui'; // only importing the types
import './index.css';
import 'jquery-ui/autocomplete';
import 'jquery-ui/button';
import 'jquery-ui-css/all.css';

import data from '../data.json' with { type: "json" }

const names: string[] = data.list.map(entry => entry.name);
const urls: Record<string, string> = Object.fromEntries(data.list.map(entry => [entry.name.toLowerCase(), entry.url]));

const getUrl = (name: string) => urls[name.toLowerCase()];

function openChangeLog(name: string): void {
	const url = getUrl(name);
	if (url) window.open(url, '_blank');
}

$("#autocomplete").autocomplete({
	source: (given: {term: string}, callback: (data: string[]) => {}) => {
		let term = given.term.trim().toLowerCase();
		callback (names.filter(name => name.toLowerCase().search(term) > -1));
	},
	select: (_event, ui) => {
		openChangeLog(ui.item.value);
	}
});

$("#button")
	.button()
	.click(() => {
		const value = $("#autocomplete").val();
		if (typeof value === 'string')
			openChangeLog(value);
	});