import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "はっぱの うちわを あおぐと ふうそく30メートルの とっぷうが まきおこり みんかを ふきとばす。" },
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },
	level: 48,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "やみのうちわ" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、相手のベンチの進化ポケモン1匹を、1進化ぶん退化させる。退化のためにはがした「ポケモンのカード」は、相手プレイヤーの手札にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "てんぐのまい" },
			damage: "50+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [275],
}

export default card
