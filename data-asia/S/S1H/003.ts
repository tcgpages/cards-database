import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "イオルブ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "サイコパワーを 放ち 周囲を 調べている。 観測範囲は 周囲 １０キロにも 達するぞ。" },
	stage: "Stage2",
	evolveFrom: { ja: "レドームシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "バグズレーダー" },
			effect: { ja: "自分の番に1回使える。相手の山札を上から3枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブレインウェーブ" },
			damage: "90+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568479 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [826],
}

export default card
