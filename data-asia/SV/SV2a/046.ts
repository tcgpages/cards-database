import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "パラス",
		'zh-tw': "派拉斯",
		th: "พารัส",
		id: "Paras",
	},

	illustrator: "Yoriyuki Ikegami",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: {
		ja: "冬虫夏草と いう キノコが 虫を 操っているのだ。 虫の 意思は 無視される。",
		'zh-tw': "控制蟲子的是一種 叫做冬蟲夏草的蕈類。 蟲子的意志會被忽視。",
		th: "เห็ดที่ชื่อโทจูคะโซจะคอยบงการแมลง โดยไม่สนใจความต้องการของแมลง",
		id: "Jamur ulat Yarsagumba mengendalikan bagian tubuh serangga dari Paras. Kemauan serangga tidak dipedulikan.",
	},

	stage: "Basic",

	attacks: [
		{
			name: {
				ja: "ふむ",
				'zh-tw': "踩",
				th: "เหยียบ",
				id: "Menginjak",
			},
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: {
				ja: "ほうしだま",
				'zh-tw': "孢子彈",
				th: "ลูกสปอร์",
				id: "Bola Spora",
			},
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: {
				ja: "相手のバトルポケモンをねむりにする。",
				'zh-tw': "將對手的戰鬥寶可夢【睡眠】。",
				th: "ทำให้โปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามเป็นสภาวะ[หลับ]",
				id: "Ubah kondisi Pokémon Bertarung lawan menjadi Tidur.",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "x2" }],
	resistances: [],

	variants: [
		{
			languages: ["ja"],
			type: "normal",
			thirdParty: {
				tcgplayer: 566391,
				cardmarket: 719488,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "normal",
			thirdParty: {
				cardmarket: 719488,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				tcgplayer: 566592,
				cardmarket: 837309,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 837309,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				tcgplayer: 566745,
				cardmarket: 837310,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				cardmarket: 837310,
			},
		},
	],

	retreat: 2,
	regulationMark: "G",
	rarity: "Common",
	dexId: [46],
};

export default card;
