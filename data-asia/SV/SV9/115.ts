import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "リーリエのピッピex"
	},

	illustrator: "5ban Graphics",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [35],
	hp: 190,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			ja: "フェアリーゾーン"
		},

		effect: {
			ja: "このポケモンがいるかぎり、相手の場の{N}ポケモン全員の弱点は、すべて{P}タイプになる。［弱点は「×2」で計算する。］"
		}
	}],

	attacks: [{
		cost: ["Psychic", "Colorless"],

		name: {
			ja: "フルムーンロンド"
		},

		damage: "20+",

		effect: {
			ja: "おたがいのベンチポケモンの数×20ダメージ追加。"
		}
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: {
				cardmarket: 807702,
				tcgplayer: 614991,
				cardtrader: 318628,
			},
		},
	],

	retreat: 1,
	regulationMark: "I"
}

export default card