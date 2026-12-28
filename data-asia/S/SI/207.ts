import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ダグトリオ",
		'zh-tw': "三地鼠"
	},

	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: {
		ja: "地下１００キロまで 掘り進む。 パワーを秘めた 三つ子の ディグダ。 地面の下は だれも 知らない。",
		'zh-tw': "三胞胎的地鼠，擁有能夠挖掘到 地下１００公里深的潛力。沒人知道 牠在地下的部分究竟長成什麼樣子。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "トリプルヘッド",
			'zh-tw': "三重頭擊"
		},

		effect: {
			ja: "コインを3回投げ、オモテの数×60ダメージ。すべてオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。",
			'zh-tw': "擲3次硬幣，造成正面出現的次數×60點傷害。若全部為正面，則在下個對手的回合，這隻寶可夢不會受到招式的傷害與效果的影響。"
		},

		damage: "60×",
		cost: ["Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ディグダ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587917,
				tcgplayer: 595770,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [51]
}

export default card