import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "ザルード" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "体に 生える ツルは ちぎれると 土の 栄養分となって 森の 植物たちを 育てるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すいつくつる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ジャングルボンバー" },
			damage: 110,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523660,
				tcgplayer: 594312,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [893],
}

export default card
