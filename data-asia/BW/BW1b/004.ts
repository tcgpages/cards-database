import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ヤナップ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "元気の ない ポケモンに 頭の 葉っぱを 分け与える。 疲れを 取る 効果が あるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つるのムチ" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569903,
				tcgplayer: 600869,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569903,
				tcgplayer: 600869,
			},
		},
	],
	rarity: "Common",
	dexId: [511],
}

export default card
