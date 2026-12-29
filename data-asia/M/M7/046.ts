import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "Krgc",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "翼を 使い 空中で 姿勢を 制御。 防ぎにくい 頭上から 攻撃を 仕掛ける。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "みなぎるおうえん" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモンは、ワザ「ガッツファイト」を使うためのエネルギーが、無エネルギー1個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "どつく" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735211 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [701],
}

export default card
