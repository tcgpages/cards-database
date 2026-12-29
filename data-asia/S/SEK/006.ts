import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "マナフィ" },
	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "どんな ポケモンとでも 心を 通い合わせる ことが できる 不思議な 能力を 持っている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "うみのそうさく" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を上から6枚見る。その中からポケモンを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523745,
				tcgplayer: 594261,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [490],
}

export default card
