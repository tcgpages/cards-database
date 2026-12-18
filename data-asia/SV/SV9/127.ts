import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "Nのゾロアークex"
	},

	illustrator: "Megumi Mizutani",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [571],
	hp: 280,
	types: ["Darkness"],
	evolveFrom: { ja: "Nのゾロア" },
	stage: "Stage1",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			ja: "とりひき"
		},

		effect: {
			ja: "自分の番に、自分の手札を1枚トラッシュするなら、1回使える。自分の山札を2枚引く。"
		}
	}],

	attacks: [{
		cost: ["Darkness", "Darkness"],

		name: {
			ja: "ナイトジョーカー"
		},

		effect: {
			ja: "自分のベンチの「Nのポケモン」が持つワザを1つ選び、このワザとして使う。"
		}
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: {
				cardmarket: 807714,
				tcgplayer: 615003,
				cardtrader: 318638,
			},
		},
	],

	retreat: 2,
	regulationMark: "I"
}

export default card