import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "使われなくなった 炭鉱には たくさんの コータスが 住みついて 石炭を せっせと 掘っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひだね" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564283,
				tcgplayer: 605096,
			},
		},
	],
	rarity: "None",
	dexId: [324],
}

export default card
