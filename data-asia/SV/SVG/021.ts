import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "１日に 食べ物を ４００キロ  食べないと 気がすまない。  食べ終わると 眠ってしまう。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "へいきなしぼう" },
			effect: { ja: "このポケモンは、相手のポケモンが使うワザの効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "どっすんグースカ" },
			damage: 180,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。このねむりで投げるコインは2回になり、すべてオモテが出ないと回復しない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 744984 },
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [143],
}

export default card
