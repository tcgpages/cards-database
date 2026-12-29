import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "メグロコ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "砂漠の 砂の 中で 生活。 太陽に 暖められた 砂が 体温の 低下を 防ぐのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなもぐり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "どつく" },
			damage: 40,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569278,
				tcgplayer: 601413,
			},
		},
	],
	rarity: "Common",
	dexId: [551],
}

export default card
