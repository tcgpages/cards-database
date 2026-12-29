import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "たくさんの うごめく ツルに 被われて 正体不明。 青いツルは 一生 伸びる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "つるのムチ" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568384,
				tcgplayer: 601633,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568384,
				tcgplayer: 601633,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
