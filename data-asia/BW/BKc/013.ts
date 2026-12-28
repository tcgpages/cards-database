import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "コバルオン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "ポケモンを 守るため 人間と 争った 伝説の ポケモン。 沈着 冷静な 性格。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メタルホーン" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "せいなるつるぎ" },
			damage: 100,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「せいなるつるぎ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 605001,
				cardmarket: 569842,
			},
		},
	],
	rarity: "None",
	dexId: [638],
}

export default card
