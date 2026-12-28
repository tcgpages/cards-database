import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "トドグラー" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "タマザラシ" },
	level: 31,

	attacks: [
		{
			name: { ja: "アイスコール" },
			cost: [],
			effect: { ja: "自分の山札の水エネルギーを2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ぜったいれいど" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678097,
				tcgplayer: 607213,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678097 },
		},
	],
	rarity: "Uncommon",
	dexId: [364],
}

export default card
