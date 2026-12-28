import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ウツボット" },
	illustrator: "Gapao",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],

	description: { ja: "体内に 取りこまれた ものは どんなに 硬くても 溶解液で 跡形なく 溶かされてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ウツドン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "アシッドトラップ" },
			effect: { ja: "場に自分のスタジアムが出ているなら、自分の番に1回使える。相手のバトルポケモンをどくとやけどにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "リーフドレイン" },
			damage: 120,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735168 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [71],
}

export default card
