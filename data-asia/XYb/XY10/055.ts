import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "キングドラEX" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "おおあらし" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
		{
			name: { ja: "ドラゴントレイル" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている基本雷エネルギーの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562997,
				tcgplayer: 602939,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562997 },
		},
	],
	rarity: "Double rare",
	dexId: [230],
}

export default card
