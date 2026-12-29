import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "レジロックEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "レジパワー" },
			effect: { ja: "このポケモンがいるかぎり、自分の闘ポケモン（「レジロックEX」をのぞく）が使うワザの、相手のバトルポケモンへのダメージは「+10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "がんばんプレス" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562925,
				tcgplayer: 605401,
			},
		},
	],
	rarity: "None",
	dexId: [377],
}

export default card
