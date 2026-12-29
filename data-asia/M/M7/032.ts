import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタ" },
	illustrator: "UKUMO uiti",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "特殊な 発声法で 歌う メロディは 聞いた者の 感情を 自在に 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かんげいソング" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを3枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "まどわす" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735197 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [648],
}

export default card
