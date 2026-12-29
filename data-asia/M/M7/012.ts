import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "温かい ６本の 尻尾は 体が 育つごとに 毛並みが 良くなり 美しく なっていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくステップ" },
			damage: "20×",
			cost: ["Fire"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735177 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [37],
}

export default card
