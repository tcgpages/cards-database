import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴルバット",
		'zh-tw': "大嘴蝠"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ひっそりドロー",
			'zh-tw': "無聲抽出"
		},

		effect: {
			ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を2枚引く。",
			'zh-tw': "在自己的回合，當從手牌使出這張卡並完成進化時，可使用1次。從自己的牌庫抽出2張卡。"
		}
	}],

	attacks: [{
		name: {
			ja: "エアスラッシュ",
			'zh-tw': "空氣斬"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 50,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "１度に ３００シーシーの 血液を 吸い取る。 あまりに たくさん 血を 吸って 飛べなくなることも ある。" },
	evolveFrom: { ja: "ズバット" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587960,
				tcgplayer: 595818,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [42]
}

export default card