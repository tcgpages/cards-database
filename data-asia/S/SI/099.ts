import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ユキメノコ",
		'zh-tw': "雪妖女"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "しもふらし",
			'zh-tw': "降霜"
		},

		effect: {
			ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分のトラッシュから水エネルギーを1枚選び、自分のポケモンにつける。",
			'zh-tw': "在自己的回合，當從手牌使出這張卡並完成進化時，可使用1次。從自己的棄牌區選擇1張【水】能量卡，附於自己的寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "クリスタルブレス",
			'zh-tw': "水晶吐息"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 90,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "マイナス５０度の 冷気を 吐き 凍らせた 獲物を すみかに 持ち帰り きれいに 並べる。" },
	evolveFrom: { ja: "ユキワラシ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587809,
				tcgplayer: 595636,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [478]
}

export default card