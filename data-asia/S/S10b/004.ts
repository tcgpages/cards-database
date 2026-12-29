import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "かがやくフシギバナ",
		'zh-tw': "光輝妙蛙花"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],

	description: {
		ja: "太陽エネルギーを 栄養にして 大きな花が 開く。 日なたに 引き寄せられるように 移動する。",
		'zh-tw': "把太陽的能源當成養分，開出碩大的花朵。總是朝著有陽光的地方移動。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "サニーブルーム",
			'zh-tw': "陽光綻放"
		},

		effect: {
			ja: "自分の番の終わりに1回使える。自分の手札が4枚になるように、山札を引く。",
			'zh-tw': "在自己的回合結束時，可使用1次。從牌庫抽卡直到自己的手牌滿4張為止。"
		}
	}],

	attacks: [{
		name: {
			ja: "きけんなかふん",
			'zh-tw': "危險花粉"
		},

		effect: {
			ja: "相手のバトルポケモンをどくとやけどとこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】，【灼傷】與【混亂】。"
		},

		damage: 90,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576727 },
			languages: ["ja"],
		},
	],
	rarity: "Radiant Rare",
	dexId: [3]
}

export default card