import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },
	level: 44,

	attacks: [
		{
			name: { ja: "おいつめる" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "コンバートブロー" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分に超エネルギーがついているなら、相手をどくにする。闘エネルギーがついているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676190,
				tcgplayer: 607727,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676190 },
		},
	],
	rarity: "Holo Rare",
	dexId: [454],
}

export default card
