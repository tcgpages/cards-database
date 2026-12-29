import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "レジロック" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "体を 作っている 岩石と 同じ 物が 世界中の あらゆる 地層で 見つかっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "がんせきおとし" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
		{
			name: { ja: "メガトンフォール" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571966 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [377],
}

export default card
