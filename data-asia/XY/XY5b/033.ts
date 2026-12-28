import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "マナフィ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "どんな ポケモンとでも 心を 通い合わせる ことが できる 不思議な 能力を 持っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんかいのうず" },
			cost: ["Water"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札を6枚引く。" },
		},
		{
			name: { ja: "ライフセーブ" },
			cost: ["Water"],
			effect: { ja: "自分のトラッシュから水ポケモンを2枚選び、相手に見せてから、手札に加える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563787,
				tcgplayer: 603769,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563787 },
		},
	],
	rarity: "Rare",
	dexId: [490],
}

export default card
