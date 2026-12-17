import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ノココッチex"
	},

	illustrator: "5ban Graphics",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [982],
	hp: 270,
	types: ["Colorless"],
	evolveFrom: { ja: "ノコッチ" },
	stage: "Stage1",
	suffix: "ex",

	attacks: [{
		cost: ["Colorless"],

		name: {
			ja: "ぎゃっきょうテール"
		},

		damage: "60×",

		effect: {
			ja: "相手の場の「ポケモンex」の数×60ダメージ。"
		}
	}, {
		cost: ["Colorless", "Colorless", "Colorless"],

		name: {
			ja: "ドリルブレイク"
		},

		damage: 150,

		effect: {
			ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。"
		}
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: {
				cardmarket: 807707,
				tcgplayer: 614996,
				cardtrader: 318632,
			},
		},
	],

	retreat: 3,
	regulationMark: "I"
}

export default card