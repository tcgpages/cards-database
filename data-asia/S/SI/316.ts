import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "レックウザVMAX",
		'zh-tw': "烈空坐VMAX"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 320,
	types: ["Dragon"],
	stage: "VMAX",

	abilities: [{
		type: "Ability",

		name: {
			ja: "そうくうのはどう",
			'zh-tw': "蒼空波動"
		},

		effect: {
			ja: "自分の番に1回使える。自分の手札をすべてトラッシュし、山札を3枚引く。",
			'zh-tw': "在自己的回合時，可使用1次。將自己的手牌全部丟棄，從牌庫抽出3張卡。"
		}
	}],

	attacks: [{
		name: {
			ja: "ダイバースト",
			'zh-tw': "極巨爆破"
		},

		effect: {
			ja: "このポケモンについている炎または雷タイプのどちらかの基本エネルギーを好きなだけトラッシュし、その枚数×80ダメージ追加。",
			'zh-tw': "將這隻寶可夢身上附加的【火】或者【雷】任一屬性的任意數量的基本能量卡丟棄，增加其張數×80點傷害。"
		},

		damage: "20+",
		cost: ["Fire", "Lightning"]
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "レックウザV" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588026,
				tcgplayer: 595902,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [384]
}

export default card