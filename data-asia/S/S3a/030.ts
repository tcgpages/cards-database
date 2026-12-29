import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ディアンシー" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "両手の すきまで 空気中の 炭素を 圧縮して たくさんの ダイヤを 一瞬で 生み出す。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "きらめきのベール" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員が、相手のポケモンから受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "センシングレイ" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "この番、手札からサポートを出して使っていたなら、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571931 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [719],
}

export default card
