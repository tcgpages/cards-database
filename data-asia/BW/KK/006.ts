import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "キュレムEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "げきりん" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "ギガフロスト" },
			damage: 150,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567499 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 604729 },
		},
	],
	rarity: "None",
	dexId: [646],
}

export default card
