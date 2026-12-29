import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ボスゴドラ",
		'zh-tw': "波士可多拉"
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "ガードプレス",
			'zh-tw': "防守壓制"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-30」點。"
		},

		damage: 100,
		cost: ["Metal", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ちきゅうわり",
			'zh-tw': "劈地球"
		},

		effect: {
			ja: "自分のポケモン全員にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "自己的所有寶可夢也各受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 240,
		cost: ["Metal", "Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "鋼の ツノで 硬い 岩盤を 突き崩しながら 食料の 鉄を 探して トンネルを 掘る。" },
	evolveFrom: { ja: "コドラ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588008,
				tcgplayer: 595881,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [306]
}

export default card