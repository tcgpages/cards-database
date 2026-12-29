import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のグラードン" },
	illustrator: "Kazuo Yazawa",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting", "Darkness"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "パワーセーバー" },
			effect: { ja: "おたがいの場の「マグマ団のポケモン」の合計が4匹より少ないなら、このポケモンはワザを使うことができない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちょくげきだん" },
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。" },
		},
		{
			name: { ja: "すりつぶす" },
			damage: "50+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターが2個以上のっているなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594631 },
		},
	],
	rarity: "Classic Collection",
	dexId: [383],
}

export default card
