import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ズバット" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "超音波を だして 周りの  様子を 確かめながら 飛ぶので  両目が なくても 大丈夫。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604924,
				cardmarket: 568169,
			},
		},
	],
	rarity: "None",
	dexId: [41],
}

export default card
