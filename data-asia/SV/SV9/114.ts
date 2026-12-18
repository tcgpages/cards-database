import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ナンジャモのハラバリーex"
	},

	illustrator: "5ban Graphics",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [939],
	hp: 280,
	types: ["Lightning"],
	evolveFrom: { ja: "ナンジャモのズピカ" },
	stage: "Stage1",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			ja: "エレキストリーマー"
		},

		effect: {
			ja: "自分の番に何回でも使える。自分の手札から「基本{L}エネルギー」を1枚選び、自分の「ナンジャモのポケモン」につける。"
		}
	}],

	attacks: [{
		cost: ["Lightning", "Lightning", "Lightning", "Colorless"],

		name: {
			ja: "サンダーボルト"
		},

		damage: 230,

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。"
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
				cardmarket: 807701,
				tcgplayer: 614990,
				cardtrader: 318627,
			},
		},
	],

	retreat: 2,
	regulationMark: "I"
}

export default card