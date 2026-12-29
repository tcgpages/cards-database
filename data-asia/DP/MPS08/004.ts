import { Card } from "../../../interfaces"
import Set from "../MPS08"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },
	level: "53",

	attacks: [
		{
			name: { ja: "チャージビーム" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュのエネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "メタリックボルト" },
			damage: 60,
			cost: ["Lightning", "Metal", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の雷エネルギーと鋼エネルギーを、それぞれ1個ずつトラッシュしてよい。その場合、このワザのダメージは「120」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566535,
				tcgplayer: 613769,
			},
		},
	],
	rarity: "None",
	dexId: [462],
}

export default card
