import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "たくさんの うごめく ツルに 被われて 正体不明。 青いツルは 一生 伸びる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567903 },
		},
	],
	rarity: "None",
	dexId: [114],
}

export default card
