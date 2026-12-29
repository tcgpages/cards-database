import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "おおきな りょうめで 360ど あらゆる ほうこうを みわたして エサとなる むしを さがしている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "フリーフライト" },
			effect: { ja: "このポケモンにエネルギーがついていないなら、このポケモンの「にげるエネルギー」は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "スピードひこう" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668788,
				tcgplayer: 608380,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668788 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668788 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668788 },
		},
	],
	rarity: "Common",
	dexId: [193],
}

export default card
