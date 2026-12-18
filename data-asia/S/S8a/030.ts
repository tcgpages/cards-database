import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ミュウ"
	},

	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: {
		ja: "遺伝子には すべての ポケモンの 情報が 含まれているので あらゆる 技が 使えるという。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "ふしぎなしっぽ"
		},

		effect: {
			ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を上から6枚見る。その中からグッズを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。"
		}
	}],

	attacks: [{
		name: {
			ja: "サイコショット"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	rarity: "Secret Rare",
	dexId: [151],

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: { cardmarket: 580164, tcgplayer: 571822 }
		}
	]
}

export default card
