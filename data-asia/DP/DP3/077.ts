import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "1ねんに 1かい だっぴする。 がんせきのような かたい からだは ダイナマイトでも きずつかない。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴローン" },
	level: 52,

	attacks: [
		{
			name: { ja: "どうじなげ" },
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "メガトンロック" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "のぞむなら、このワザのダメージを「40」にしてよい。その場合、次の相手の番、自分が受けるワザによるダメージは、「-40」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698848,
				tcgplayer: 605920,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698848,
				tcgplayer: 605920,
			},
		},
	],
	rarity: "Rare",
	dexId: [76],
}

export default card
