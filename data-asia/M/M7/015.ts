import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "yeinART",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "ポカンと 頭を 叩かれるとき 甲羅に 引っこんで 避ける。 でも ちょっとだけ 尻尾が 出ているよ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 50,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735180 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [8],
}

export default card
