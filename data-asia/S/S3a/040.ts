import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "イワンコ" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "首の 岩を こすりつけてくるのは 親愛の 証。 ただし 岩は 鋭いので かなり 痛いぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "うしろげり" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571968 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [744],
}

export default card
