import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "Hiroaki Ito",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "うでの さきから せっし2000どの ひのたまを はっしゃする。 かざんの かこうを すみかにする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },
	level: 48,

	attacks: [
		{
			name: { ja: "えんばく" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "かえんだいこ" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の進化前に「ブビィ」のカードがないなら、自分の手札のエネルギーを2枚トラッシュ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699016,
				tcgplayer: 605817,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699016,
				tcgplayer: 605817,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [467],
}

export default card
