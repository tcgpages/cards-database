import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ボーマンダex"
	},

	illustrator: "5ban Graphics",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [373],
	hp: 320,
	types: ["Dragon"],
	evolveFrom: { ja: "コモルー" },
	stage: "Stage2",
	suffix: "ex",

	attacks: [{
		cost: ["Fire", "Colorless", "Colorless"],

		name: {
			ja: "ワイドブラスト"
		},

		effect: {
			ja: "相手のベンチポケモン全員に、それぞれ50ダメージ。［ベンチは弱点・抵抗力を計算しない。］"
		}
	}, {
		cost: ["Fire", "Water", "Colorless", "Colorless"],

		name: {
			ja: "ドラゴンインパクト"
		},

		damage: 300,

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。"
		}
	}],

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: {
				cardmarket: 807706,
				tcgplayer: 614995,
				cardtrader: 318631,
			},
		},
	],

	retreat: 2,
	regulationMark: "I",
}

export default card