import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "プラズマで できた からだを もつ。 でんかせいひんに もぐりこみ わるさを することで しられている。" },
	stage: "Basic",
	level: "37",

	attacks: [
		{
			name: { ja: "デュアルトランス" },
			cost: [],
			effect: { ja: "自分のトラッシュの基本エネルギーを2枚まで選び、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "エネリフレクト" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のエネルギーを1個、自分のベンチポケモンにつけ替える。（自分のベンチポケモンがいないなら、この効果はなくなる。）" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690694,
				tcgplayer: 609367,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690694,
				tcgplayer: 609367,
			},
		},
	],
	rarity: "None",
	dexId: [479],
}

export default card
