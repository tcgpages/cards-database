import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "クレベース" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "背中に 数匹の カチコールを 乗せて 暮らす 様子は まるで 氷の 航空母艦のようだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "カチコール" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ひょうかいくずし" },
			cost: ["Water", "Water", "Water"],
			effect: { ja: "自分の山札を上から3枚トラッシュし、その中の水エネルギーの枚数×3枚ぶん、相手の山札を上からトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562575,
				tcgplayer: 603267,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562575 },
		},
	],
	rarity: "Uncommon",
	dexId: [713],
}

export default card
