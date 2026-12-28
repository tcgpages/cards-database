import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "コイル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "空中に 浮いたまま 移動して 左右の ユニットから 電磁波などを 放射する。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ピカピカゆうどう" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、このポケモンのにげるために必要なエネルギーは、自分のベンチの「コイル」の数ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ピッカリだま" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562717,
				tcgplayer: 605535,
			},
		},
	],
	rarity: "None",
	dexId: [81],
}

export default card
