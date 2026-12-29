import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル マッギョ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "鉄分 たっぷりの 泥の 中で 生息していたため 頑丈な 鋼の 体に 変化した。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はんげき" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "はさんでしめる" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571936 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [618],
}

export default card
