import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "アゲハントM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "タッグりんぷん" },
			damage: 30,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "自分の場に「ヘラクロスM」がいるなら、相手をどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613747 },
		},
	],
	rarity: "None",
	dexId: [267],
	suffix: "SP",
}

export default card
