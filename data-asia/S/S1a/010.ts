import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "カジッチュ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "一生 りんごの 中で 暮らし 天敵の 鳥ポケモンに 出会うと りんごの 振りをして 身を守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "10+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570193 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [840],
}

export default card
