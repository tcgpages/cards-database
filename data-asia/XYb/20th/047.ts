import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "１日に 食べ物を ４００キロ 食べないと 気がすまない。 食べ終わると 眠ってしまう。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "にどね" },
			effect: { ja: "ポケモンチェックのとき、このポケモンのねむりで投げるコインの数は2回になり、すべてオモテが出ないと回復しない。" },
		},
	],

	attacks: [
		{
			name: { ja: "たおれこみプレス" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563078,
				tcgplayer: 605258,
			},
		},
	],
	rarity: "None",
	dexId: [143],
}

export default card
