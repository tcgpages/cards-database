import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "ヒトモシ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "明かりを 灯して 道案内を するように 見せかけながら 生命力を 吸い取っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "テレポートブレイク" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604668 },
		},
	],
	rarity: "None",
	dexId: [607],
}

export default card
