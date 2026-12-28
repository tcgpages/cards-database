import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "人の 姿を 見ると シッポで 穴を 掘って 逃げてしまう。 もし 出会えたなら ラッキーだよ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "さいごのひとほり" },
			effect: { ja: "このポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、相手の山札を上から2枚トラッシュする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568781 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [206],
}

export default card
