import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アリゲイツ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "いちど かみつくと キバが ぬけるまで ぜったいに はなさない。 ぬけた キバは すぐに はえてくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワニノコ" },
	level: 27,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんかでげんき" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の山札のカードを上から5枚見て、その中のエネルギーをすべて選び、相手プレイヤーに見せてから、手札に加える。その後、残りのカードを山札にもどし、山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "むしゃぶりつく" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699026,
				tcgplayer: 605864,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699026,
				tcgplayer: 605864,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [159],
}

export default card
