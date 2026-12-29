import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ポポッコ",
		'zh-tw': "毽子花"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: {
		ja: "太陽の 光を 浴びるため 花びらを 広げるだけでなく 近づこうと 空に 浮かんでしまう。",
		'zh-tw': "為了沐浴陽光，不僅會打開花瓣，還會為了更接近太陽而飄上空中。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ソーラーしんか",
			'zh-tw': "日光進化"
		},

		effect: {
			ja: "自分の番に、自分の手札からエネルギーをこのポケモンにつけるたび、1回使える。このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。",
			'zh-tw': "在自己的回合，每次從自己的手牌將能量附於這隻寶可夢身上時，可使用1次。從自己的牌庫選擇1張從這隻寶可夢進化而來的卡，放置於這隻寶可夢身上完成進化。並且重洗牌庫。"
		}
	}],

	attacks: [{
		name: {
			ja: "かいてんアタック",
			'zh-tw': "迴轉攻擊"
		},

		damage: 20,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	evolveFrom: { ja: "ハネッコ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569414 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [188]
}

export default card