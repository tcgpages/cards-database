import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アメモース" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "めだまもようの しょっかくを もつ。 4まいの はねで うかびあがり ぜんごさゆうに うごくことができる。" },
	stage: "Stage1",
	evolveFrom: { ja: "アメタマ" },
	level: 32,

	attacks: [
		{
			name: { ja: "えんしんりょく" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のにげるエネルギー×20ダメージ。" },
		},
		{
			name: { ja: "うずまくはもん" },
			damage: "30+",
			cost: ["Grass", "Grass"],
			effect: { ja: "相手の場に水ポケモンがいるなら、30ダメージを追加し、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699006,
				tcgplayer: 605852,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699006,
				tcgplayer: 605852,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [284],
}

export default card
